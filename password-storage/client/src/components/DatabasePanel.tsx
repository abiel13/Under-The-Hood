import { type User } from "../types/user";
import Card from "./Card";

type Props = {
  users: User[];
};

export default function DatabasePanel({ users }: Props) {
  return (
    <Card title="③ Database" subtitle="Only the hash and salt are stored.">
      <table className="w-full text-left">
        <thead>
          <tr className="text-gray-500">
            <th>Email</th>

            <th>Salt</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id} className="border-t border-white/10">
              <td className="py-3">{user.email}</td>

              <td className="font-mono text-green-400">
                {user.password_salt.slice(0, 12)}...
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}
