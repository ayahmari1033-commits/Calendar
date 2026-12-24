export default function DateHeader()
{
    const today = new Date();

    const formattedDate = today.toLocaleDateString('en-US',
    {
        year: 'numeric',
        month: 'long',
    });

    return(
        <header>
            <h2>{formattedDate}</h2>
        </header>
    );
}