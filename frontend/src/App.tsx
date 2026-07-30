import { useHealthCheck } from "./api/useHealthCheck";

function App() {
  const { data, isLoading, isError, error } = useHealthCheck();

  return (
    <main>
      <h1>Weather Tracking</h1>
      <p>Backend connection status:</p>
      {isLoading && <p>Checking connection...</p>}
      {isError && <p>Error: {error.message}</p>}
      {data && (
        <p>
          status: {data.status}, db: {data.db}
        </p>
      )}
    </main>
  );
}

export default App;
