interface ErrorMessageProps {
  message: string;
}

export default function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <div className="bg-red-50 border border-red-200 text-red-800 px-6 py-4 rounded-lg">
      <p className="font-medium">⚠️ Error</p>
      <p className="mt-1">{message}</p>
    </div>
  );
}
