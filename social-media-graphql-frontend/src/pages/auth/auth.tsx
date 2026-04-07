import { Link } from "react-router-dom";
import { cn } from "../../lib/utils";
import { UserAuthForm } from "../../components/user-auth-form";
import Logo from "../../components/logo";
import ThemeSelector from "../../components/ThemeSelector";

interface AuthPageProps {
  authType: "signin" | "signup";
}

const AuthPage: React.FC<AuthPageProps> = ({ authType }) => {
  const isSignIn = authType === "signin";
  const pageTitle = isSignIn ? "Welcome back" : "Create your DevConnect account";
  const pageDescription = isSignIn
    ? "Sign in to continue your conversations with the developer community."
    : "Build your profile and start sharing posts with your network.";

  return (
    <>
      <div className="container relative min-h-screen flex-col items-center justify-center grid lg:max-w-none lg:grid-cols-2 lg:px-0 bg-gradient-to-b from-background via-background to-sky-50/50 dark:to-slate-950">
        <div className="absolute right-20 top-4 md:right-24 md:top-9">
          <ThemeSelector />
        </div>
        <Link
          to={isSignIn ? "/signup" : "/signin"}
          className={cn(
            "absolute right-4 top-4 md:right-8 md:top-8 rounded-full border border-border/70 px-4 py-2 text-sm font-medium transition-colors hover:bg-accent"
          )}
        >
          {isSignIn ? "Create account" : "Sign in"}
        </Link>
        <div className="relative hidden h-full flex-col p-10 text-white dark:border-r lg:flex overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-sky-500 via-blue-500 to-indigo-600" />
          <div className="absolute -right-24 top-16 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -left-24 bottom-8 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <Logo showText={true} />
          <div className="relative z-20 mt-16 space-y-4">
            <p className="text-sm font-semibold uppercase tracking-widest text-white/80">
              DevConnect
            </p>
            <h2 className="!text-4xl font-bold tracking-tight text-white">
              Connect, collaborate, and grow like a developer community should.
            </h2>
          </div>
          <div className="relative z-20 mt-auto">
            <blockquote className="space-y-2">
              <p className="text-lg text-white/95">
                &ldquo;Built for builders. DevConnect helps you stay close to your
                people, your ideas, and the projects that move your career
                forward.&rdquo;
              </p>
              <footer className="text-sm text-white/80">Team DevConnect</footer>
            </blockquote>
          </div>
        </div>
        <div className="lg:p-8">
          <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[390px] rounded-2xl border border-border/70 bg-card/90 p-6 shadow-sm backdrop-blur">
            <div className="flex flex-col space-y-2 text-center">
              <h1 className="text-3xl font-bold tracking-tight">
                {pageTitle}
              </h1>
              <p className="text-sm text-muted-foreground">{pageDescription}</p>
            </div>
            <UserAuthForm authType={authType} />
            <p className="px-8 text-center text-sm text-muted-foreground">
              By clicking continue, you agree to our{" "}
              <Link
                to="/terms"
                className="underline underline-offset-4 hover:text-primary"
              >
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link
                to="/privacy"
                className="underline underline-offset-4 hover:text-primary"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default AuthPage;
