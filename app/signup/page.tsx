import SignupForm from "../components/form/SignupForm"

export default function Signup() {
    return (
        <div className="flex flex-1 flex-col items-center justify-center bg-zinc-950 font-sans text-white px-4">
            <h1 className="mb-6">Signup below</h1>
            <SignupForm />
        </div>
    )
}