import Login from "../components/Login";

interface Props {
  setToken: (token: string) => void;
}

export default function LoginPage({ setToken }: Props) {
  return (
    <div>
      <Login setToken={setToken} />
    </div>
  );
}