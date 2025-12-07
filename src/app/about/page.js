async function takeTime(){
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Done");
        }, 3000);
    });
}

export default async function About(){
    await takeTime();
    throw new Error("Something went wrong!");
    return(
    <div>
        <h1>About route is here</h1>
    </div>
    )

}