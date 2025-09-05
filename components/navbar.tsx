import { auth, signIn, signOut } from "@/auth";
import Link from "next/link";

const Navbar = async () => {
    const session = await auth ();

    return (
        <header>
            <nav className="bg-gray-800 p-2 text-white flex justify-between items-center">
                <Link href="/">
                    <h1 className="text-lg font-bold font-sans">Next <span className="text-green-400 text-3xl">Project</span></h1>
                </Link>
                <div className="flex items-center space-x-4">
                    {session && session?.user? (
                        <>
                        <Link href="/startup/create">
                            <span>Create</span>
                        </Link>

                        <form 
                        action={async () => {
                            "use server";
                            await signOut({ redirectTo: "/" });
                        }}>
                            <button type="submit">Logout</button>
                        </form>

                        <Link href={`/user/${session?.id}`}>
                            <span>{session?.user?.name}</span>
                        </Link>
                        </>
                    ):(
                        <form action= {async () => {
                            "use server";
                        await signIn( 'github' );

                        }}>
                            <button type="submit">Login</button >
                            </form>
                    )}
                    </div>
            </nav>
        </header>
    );
};

export default Navbar;