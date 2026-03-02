import UserCard from "./UserCard";

function UserList({users}) {
    if(users.length === 0) {
        return <p>No users available.</p>;
    }

    return (
        <div>
            {users.map((user) => (
                <UserCard key={user.id} user={user} />
            ))}
        </div>
    );
}

export default UserList;