function Recipe({ drinkers }) {
  return (
    <ol>    
      <li>Boil {drinkers} cups of water.</li>
      <li>Add {drinkers} spoons of tea and {0.5 * drinkers} spoons of spice.</li>
      <li>Add {0.5 * drinkers} cups of milk to boil and sugar to taste.</li>
    </ol>
  );
}
export default function Learn({person,size})
{
    return(
        <>
        <h1>Spiced Chai Receipe</h1>
        <h3>For two</h3>
        <Recipe drinkers={2}/>
        <h3>For gathering</h3>
        <Recipe drinkers={4}/>
        </>
    );
}
