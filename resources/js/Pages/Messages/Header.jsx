import { Link } from '@inertiajs/react'
import Favicon from '../../assets/images/favicon.jpeg';
import { BiLogOutCircle } from "react-icons/bi";

function Header () {
    return (
        <>
            <div
                className="d-flex flex-row align-items-center justify-content-between mb-3 border-bottom pt-2 pb-2">
                <img src={ Favicon } alt="logo" className="rounded-circle"
                     style={ { width: '40px' } } />
                <Link href="/logout" method="post"
                      className="fs-4 color-purple bg-transparent border-0 px-0">
                    <BiLogOutCircle />
                </Link>
            </div>
        </>
    )
}

export default Header
