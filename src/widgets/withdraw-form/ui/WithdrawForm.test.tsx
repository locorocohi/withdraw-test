import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { WithdrawForm } from "./WithdrawForm";
import { WithdrawResult } from "./WithdrawResult";
import { useWithdrawStore, createWithdrawal } from "@/features/withdrawal";

vi.mock("@/features/withdrawal", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/features/withdrawal")>();
  return {
    ...actual,
    createWithdrawal: vi.fn(),
  };
});

vi.mock("sonner", () => ({
  toast: {
    error: vi.fn(),
    success: vi.fn(),
  },
}));

describe("WithdrawForm", () => {
  beforeEach(() => {
    useWithdrawStore.setState({ lastWithdrawal: null, savedAt: 0 });
    vi.clearAllMocks();
  });

  it("happy path: submit valid form creates withdrawal and shows result", async () => {
    const user = userEvent.setup();
    const withdrawal = {
      id: "w-1",
      amount: 100,
      destination: "0x123",
      status: "pending",
      createdAt: new Date().toISOString(),
    };
    vi.mocked(createWithdrawal).mockResolvedValue(withdrawal);

    render(
      <>
        <WithdrawResult />
        <WithdrawForm />
      </>
    );

    await user.type(screen.getByLabelText(/amount/i), "100");
    await user.type(screen.getByLabelText(/destination/i), "0x123");
    await user.click(screen.getByLabelText(/confirm/i));
    await user.click(screen.getByRole("button", { name: /withdraw/i }));

    await waitFor(() => {
      expect(createWithdrawal).toHaveBeenCalledWith({
        amount: 100,
        destination: "0x123",
      });
    });
    await waitFor(() => {
      expect(useWithdrawStore.getState().lastWithdrawal).toEqual(withdrawal);
    });
    expect(screen.getByText("w-1")).toBeInTheDocument();
    expect(screen.getByText("100 USDT")).toBeInTheDocument();
  });

  it("API error shows toast and keeps form data", async () => {
    const user = userEvent.setup();
    const { toast } = await import("sonner");
    vi.mocked(createWithdrawal).mockRejectedValue(new Error("Conflict"));

    render(<WithdrawForm />);

    await user.type(screen.getByLabelText(/amount/i), "50");
    await user.type(screen.getByLabelText(/destination/i), "addr");
    await user.click(screen.getByLabelText(/confirm/i));
    await user.click(screen.getByRole("button", { name: /withdraw/i }));

    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith("Conflict");
    });
    expect(screen.getByDisplayValue("50")).toBeInTheDocument();
    expect(screen.getByDisplayValue("addr")).toBeInTheDocument();
  });

  it("double submit sends only one request", async () => {
    const user = userEvent.setup();
    let resolveCreate: (v: {
      id: string;
      amount: number;
      destination: string;
      status: string;
      createdAt: string;
    }) => void;
    const fullWithdrawal = {
      id: "w-1",
      amount: 10,
      destination: "x",
      status: "pending",
      createdAt: new Date().toISOString(),
    };
    const createPromise = new Promise<typeof fullWithdrawal>((r) => {
      resolveCreate = r;
    });
    vi.mocked(createWithdrawal).mockReturnValue(createPromise);

    render(<WithdrawForm />);

    await user.type(screen.getByLabelText(/amount/i), "10");
    await user.type(screen.getByLabelText(/destination/i), "x");
    await user.click(screen.getByLabelText(/confirm/i));

    const btn = screen.getByRole("button", { name: /withdraw/i });
    await user.click(btn);
    await user.click(btn);

    expect(createWithdrawal).toHaveBeenCalledTimes(1);

    resolveCreate!(fullWithdrawal);
    await waitFor(() => {
      expect(useWithdrawStore.getState().lastWithdrawal).toEqual(fullWithdrawal);
    });
  });
});
