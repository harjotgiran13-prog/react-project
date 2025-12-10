/*function Message()
{
    return("Hello, World");
        //Or
        //return(<h1>Hello,World</h1>);
}*/

//Enter the message through variable which store some value.
function Message()
{
    const name='Harjot';
    return (
        <h1>
            Hello, {name}
        </h1>
    );
}
export default Message;