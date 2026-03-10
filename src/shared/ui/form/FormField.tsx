interface FormFieldProps {
  children: React.ReactNode;
  error?: string;
}

export function FormField({ children, error }: FormFieldProps) {
  return (
    <div>
      {children}
      <div className="min-h-5 mt-1">
        {error && (
          <p className="text-red-600 text-sm" role="alert">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
