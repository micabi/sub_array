# 与えられた整数の配列 ( nums ) の中から、連続する一部を取り出して合計した際に、最大となる部分の合計値を取得する

```typescript
// 与えられた整数の配列
nums: number[] = [ -2, 1, -3, 4, -1, 2, 1, -5, 4 ];
```

## ポイント1

初期値として、ループに入る時点で最初の最大値は0番目の要素-2と定義すること。

```typescript
sum: number = nums[0]; // -2;
```

ループしながらn番目の要素と足し算をして、その結果とn番目の要素自身の大きさを比べる。
n番目の値のほうが大きければ足し算をリセットして最大値をnums[n]の値に更新する。
足し算の結果の方が大きければ最大値を足し算の結果に更新し継続する。

## ポイント2

連続した要素の合計値が最大になるところを探すことが目的になるので、そこまで合計してきた値とn番目の値を比べてn番目の値の方が大きいときは連続が止まって新しい連続に入ること。また、新しい連続の開始となる要素はn番目の値となること。

```typescript
// -2 + 1 と 1で大きさを比べる。

if ( nums[n] > ( sum + num[n] ) ) {
   sum = nums[n]; // 連続した要素の合計値がn番目の値よりも小さい時点でおしまい。
  } else {
   sum = sum + num[n];
  }
```

別の書き方

```typescript
sum = Math.max(nums[n], sum + nums[n]);
```

この合計値sumをループする毎に配列に入れていく。

```typescript
answer.push(sum);

answer = [1, -2, 4, 3, 5, 6, 1, 5]; // ループを重ねたときに「より大きい」と判定された方の値の配列。
```

この配列の中から最も大きい値が求める答えとなる。

```typescript
let max: number = answer[0];

for(let j: number = 1; j < answer.length; j++) {
  if(max < answer[j]) {
    max = answer[j];
  }
}
```

別の書き方

```typescript
const max: number = Math.max(...answer);
```

## 全体を通す

```typescript
const nums: number[] = [ -2, 1, -3, 4, -1, 2, 1, -5, 4 ];

let sum: number = nums[ 0 ]!;
let answer: number[] = [];

for ( let i: number = 1; i < nums.length; i++ ) { // 最大値の初期値をnums[0]にしたのでループは1から回して比較していく。

  let num: number = nums[ i ]!;
  sum = Math.max( sum + num, num );

  answer.push( sum );
}

const max: number = Math.max(...answer);
console.log(max);
```

## 愚直にfor文で書く

```typescript
const nums: number[] = [ -2, 1, -3, 4, -1, 2, 1, -5, 4 ];

let sum: number = nums[ 0 ]!;

for ( let i: number = 1; i < nums.length; i++ ) {

  let num: number = nums[ i ]!;
  sum = Math.max( sum + num, num );

  if( num > (sum + num) ) {
    sum = num;
  } else {
    sum = sum + num;
  }

  answer.push( sum );

  let max: number = answer[0]!;
  for( let j: number = 1; j < answer.length; j++ ) {
    if( max < answer[j]! ) {
      max = answer[j];
    }
  }
}

console.log(max);
```
