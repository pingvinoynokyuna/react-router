import { Outlet } from "react-router-dom"

export const Layout = () => {
    const isAuth = true;
    return (
        <>
            <h1>React-router layout</h1>
            <Outlet />
        </>

    )
}
