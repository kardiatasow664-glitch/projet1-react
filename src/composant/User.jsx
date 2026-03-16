import React, { useEffect, useState } from 'react'

function Users() {
    const [users, setUsers] = useState([])

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then(res => res.json())
            .then(data => setUsers(data))
    }, [])

    return (
        <section id="users" className="users">
            <h2>Utilisateurs</h2>
            {users.map(user => (
                <div key={user.id} className="user-carte">
                    <p>{user.website}</p>
                </div>
            ))}
        </section>
    )
}

export default Users