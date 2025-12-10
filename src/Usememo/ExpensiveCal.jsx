function ExpensiveCalculation({number})
{
    let result=0;
    console.log('Expensive Calculation Performed');
    for( let i=0; i<=1000000000; i++){}
        result= number*2;
    return result;
}
export default ExpensiveCalculation;