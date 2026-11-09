import { userService } from "@/features/auth/services/user.service";

export default async function UsersPage() {
  try {
    const users = await userService.getAll();

    return (
      <main className="p-8">
        <h1 className="text-2xl font-bold mb-6">
          Users
        </h1>

        {users.length === 0 ? (
          <p>No users found.</p>
        ) : (
          <div className="space-y-4">
            {users.map((user) => (
              <div
                key={user.id}
                className="border rounded-lg p-4"
              >
                <h2 className="font-semibold">
                  {user.full_name}
                </h2>

                <p>{user.phone}</p>

                <p>{user.user_Role}</p>

                <p>{user.status}</p>
              </div>
            ))}
          </div>
        )}
      </main>
    );
  } catch (error) {
    return (
      <main className="p-8">
        <p>
          {error instanceof Error
            ? error.message
            : "Something went wrong"}
        </p>
      </main>
    );
  }
}