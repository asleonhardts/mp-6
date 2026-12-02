import {Suspense} from "react";
import { auth, signIn, signOut } from "@/auth";
import styled from "styled-components";

const StyledBox=styled.div`
    background-color: #D90368;
    margin: 14% auto;
    padding: 2%;
    width: 40vw;
    display: flex;
    flex-direction: column;
    align-items: center;
    box-shadow: #134074 0 1px 50px;
    border-radius: 1vw;
    border: 8px double #B50356;
`;

const StyledH1=styled.h1`
    font-family: Verdana, Geneva, Tahoma, sans-serif;
    text-align: center;
    margin-top: 2vw;
`;

const StyledP=styled.p`
    font-family: Verdana, Geneva, Tahoma, sans-serif;
    text-align: center;
`;

const StyledButton=styled.button`
    font-family: Verdana, Geneva, Tahoma, sans-serif;
    background-color: aliceblue;
    border: none;
    border-radius: 10vw;
    padding: 1vw;
    margin: 1vw;
`;

const StyledMain = styled.main`
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
`;

export default function Home() {
    return (
        <StyledMain>
            {/* displays loading message while the user auth is being retrieved for fallback */}
            <Suspense fallback={<p>Loading...</p>}>
              <UserSection />
            </Suspense>
        </StyledMain>
    );
}

async function UserSection() {
    const session = await auth();
    // if authenticated then show user info
    if (session?.user) {
        return (
            <div>
                <StyledH1>Congrats, you are in!</StyledH1>
                <StyledBox>
                    <StyledH1>User Info</StyledH1>
                    <br/>
                    <StyledP>Name: {session.user.name}</StyledP>
                    <StyledP>Email: {session.user.email}</StyledP>

                    <form action={async () => {
                      "use server";
                      await signOut();
                    }}>
                      <StyledButton type="submit">Sign Out</StyledButton>
                    </form>
                </StyledBox>
            </div>
        );
    }

    // not authenticated -> show sign-in
    return (
        <div>
            <StyledH1>Welcome to MP-6</StyledH1>
            <StyledBox>
                <StyledP>Please sign in with Google to continue :)</StyledP>

                <form action={async () => {
                    "use server";
                    await signIn("google");
                }}>
                    <StyledButton type="submit">Sign in with Google</StyledButton>
                </form>
            </StyledBox>
        </div>
    );
}