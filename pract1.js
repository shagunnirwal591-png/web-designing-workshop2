let n=prompt("Enter a number:");
let arr=[];
for(let i=1; i<=n; i++){
arr=i;
}
console.log(arr);
let sum=arr.reduce((res,curr)=>{
    return res+curr;
});
console.log(sum);