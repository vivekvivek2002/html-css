
// // console.log("vivek")

// for(let i=0;i<=5;i++){
//     let star="";
//     for(let j=0;i<=5;j++){
//         star+="*";
//     }
//     console.log(star);
// }

// for(i=0;i<=5;i++){
//     let star="";
// for(j=5;j>=i;j--){
//     star+="*"
// }
// console.log(star)
// }

// for(let i=0;i<=5;i++){
//     let star=""
// for(let j=5;j>=i;j--){
//     star+=" "
// }
// for(let k=0;k<=i;k++){
//     star+=" *"
// }
// console.log(star)
// }

// for(let i=0;i<=5;i++){
//     let star=""
// for(let j=0;j<=i;j++){
//     star+=" ";
// }
// for(k=5;k>=i;k--){
//     star+=" *"
// }
// console.log(star)
// }
  
// 1 to 5
// let num=5
// for(let i=1;i<=num;i++){
//     let number="";
// for(let j=1;j<=i;j++){
//     number+=j+" ";
// }
// console.log(number)
// }

// ----------------------------2,4,to 10 right angle
// let num=2;
// let sum=5
// for(let i=1;i<=sum;i++){
//     let number="";
// for(let j=1;j<=i;j++){
//     number+=j*num+" "
// }
// console.log(number)
// }

// --------------------------1 2,2,3,3,3,3

// for(let i=1;i<=6;i++){
//     let num="";
// for(let j=1;j<=i;j++){
//     num+=i+" "
// }
// console.log(num)
// }
// -------------------last element in first
// let num=1;
// for(let i=0;i<=5;i++){
//     let number=" ";
// for(j=0;j<=i;j++){
//     number+=num+" "
//     num+=1
// }
// num-=1
// console.log(number)
// }
// let row=4;
// for(let i=0;i<=row;i++){
//     let number="";
// for(let j=1;j<=row-i;j++){
//     number+="";
// }
// let num=1;
// for(let k=1;k<=i+1;k++){
//     number+=num+" ";
//     num+=2;
// }
//      console.log(number)
// // }
// // let num= 
// for(let i=1;i<=5;i++){
//     let number="";
// for(let j=1;j<=i;j++){
//     number+=2*j+" ";
// }
// // let num=2;
// // for(let k=1;k<=i;k++){
// //     number+=num+" ";
// // }
// console.log(number);
// }

// let row=5;
// for(let i=0;i<=row;i++){
//     let line="2";
//     let num=2;
// for(let j=2;j<=i;j++){
//     if(j==2){
//         num+=2*(i-1);
//     }else{
//         num+=2;
//     }
//     line+=" "+num;
// }
// console.log(line);
// }

// -------------------------evaluation
// ---------------------------------------2
// let arr=[5,8,12,3,7];
// let evencount=0;
// let oddcount=0;
// for(let i=0;i<arr.length;i++){
//     if (arr[i]%2==0){
//         evencount++
//     }else{
//         oddcount++
//     }
// }
// console.log(`even :${evencount}`)
// console.log(`odd :${oddcount}`)

// ----------------1
// function digitAnalysis(num){
//     return a+b+c+d

//     return num(i)>max(i)
// }
// sum=3+4+5+6
// console.log(sum);
// console.log(countsum);\


//1234 

//output 1 + 2+ 3 +4

// function digitAnalysis(num){
//     let sum=0;
//     let max=0;
//     let count=0;
//     while(num > 0){
//         let lastDigit=num%10;
//         sum=sum+lastDigit;
//         if(lastDigit>max){
//         max=lastDigit;
//         }
//         num=Math.floor(num/10)
//         count++
//      } 
    
// console.log(`sum:${sum}`);
// console.log(`max:${max}`);
// console.log(`count:${count}`
    
// )
// }
// let result=digitAnalysis(1234)

// 