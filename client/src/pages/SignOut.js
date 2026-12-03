import { useEffect } from "react";

function SignOut() {
    useEffect(() => {
        fetch("http://localhost:3000/api/auth/signout")
            .finally(() => {
                localStorage.removeItem("token");
                localStorage.removeItem("role");
                localStorage.removeItem("name");

                window.location.href = "/";
            });
    }, []);

    return <p>Signing out...</p>;
}

export default SignOut;