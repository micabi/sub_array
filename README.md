# 与えられた整数の配列 ( nums ) の中から、連続する一部を取り出して合計した際に、最大となる部分の合計値を取得する

```typescript
// 与えられた整数の配列
nums: number[] = [ -2, 1, -3, 4, -1, 2, 1, -5, 4 ];
```

## ポイント1

初期値として、ループに入る時点で最初の最大値は0番目の要素-2と定義すること。

```typescript
currentMax: number = nums[0]; // -2;
```

ループしながらn番目の要素と足し算をして、その結果とn番目の要素自身の大きさを比べる。
n番目の値のほうが大きければ最大値をnums[n]の値に代入し、そこから新たに足し算を始める。
足し算の結果の方が大きければ最大値を足し算の結果に更新し足し算を継続する。

## ポイント2

連続した要素の合計値が最大になるところを探すことが目的になるので、そこまで合計してきた値とn番目の値を比べてn番目の値の方が大きいときは連続が止まって新しい連続に入ること。また、新しい連続の開始となる要素はn番目の値となること。

```typescript
// -2 + 1 と 1で大きさを比べる。

if ( nums[n] > ( currentMax + num[n] ) ) {
   currentMax = nums[n]; // 連続した要素の合計値がn番目の値よりも小さい時点でおしまい。currentMaxが新しくなる
  } else {
   currentMax = currentMax + num[n]; // 足し算が続く
  }
```

### 別の書き方

```typescript
currentMax = Math.max(nums[n], currentMax + nums[n]);
```

この合計値currentMaxをループする毎に配列に入れていく。

```typescript
maxArray.push(currentMax);

maxArray = [1, -2, 4, 3, 5, 6, 1, 5]; // ループを重ねたときに「より大きい」と判定された方の値の配列。
```

この配列の中から最も大きい値が求める答えとなる。

```typescript
let maxSum: number = maxArray[0];

for(let j: number = 1; j < maxArray.length; j++) {
  if(maxSum < maxArray[j]) {
    maxSum = maxArray[j];
  }
}
```

別の書き方

```typescript
const maxSum: number = Math.max(...maxArray);
```

## 愚直にfor文で書く

ループの前に最大値の初期値として配列の0番目の要素を入れておき、
以降n番目の値と比較していく。

配列をふたつ用意して順番にループで回す。

1. 引数で与えられた配列の中から「n番目」 と 「n + 1番目の和」のより大きい値を収めるためのループ。currentMax[]

2. 1で作った配列の中から最も大きい値を見つけるループ。maxArray[]

## ポイント3

ループでは暫定1位の0番目要素に対して大きいか小さいかを比較していく。よってカウンター変数は1から始めている。

## ポイント4

与えられる配列の要素が1つしかない場合、ループのカウンター変数を1から始めても大丈夫か？

for文の2番目の引数は、条件を満たさなければfor文は実行されずに次の処理に進むので問題ない。

```typescript
// for文が実行されない例

const array: number[] = [1];

for(let i: number = 1; i < array.length; i++) {
  // i < array.lengthという条件が満たされないので実行されない。
}
```

## 配列を2つ使い、for文を2回まわす

```typescript
const nums: number[] = [ -2, 1, -3, 4, -1, 2, 1, -5, 4 ];

function maxSubArray ( nums: number[] ): number {

  let currentMax: number = nums[ 0 ]!; // 暫定の最大値として0番目を入れておく。
  const maxArray: number[] = [];

  maxArray.push( currentMax );  // 暫定の最大値として0番目を入れておく。

  for ( let i: number = 1; i < nums.length; i++ ) {

    if ( nums[ i ]! > ( currentMax + nums[ i ]! ) ) {

      currentMax = nums[ i ]!;

    } else {

      currentMax = currentMax + nums[ i ]!;

    }

    maxArray.push( currentMax );
  }

  let maxSum: number = maxArray[ 0 ]!; // currentMaxの0番目を入れる。

  for ( let j: number = 1; j < maxArray.length; j++ ) {
    if ( maxSum < maxArray[ j ]! ) {
      maxSum = maxArray[ j ]!;
    }
  }

  return maxSum;
}
```

## スマートに書く

for文を1回にする。値の大小比較にif文ではなくMath.maxを使う。

```typescript
const nums: number[] = [ -2, 1, -3, 4, -1, 2, 1, -5, 4 ];

function maxSubArray ( nums: number[] ): number {

  let maxSum: number = nums[ 0 ]!; // 最大値を格納する変数(初期値は配列の最初の要素)
  let currentSum: number = nums[ 0 ]!;   // 現在の合計値を格納する変数(初期値は配列の最初の要素)

  // 配列の2番目の要素から最後の要素までループ
  for(let i: number = 1; i < nums.length; i++) {
    currentSum = Math.max(nums[i]!, currentSum + nums[i]!);
    maxSum = Math.max(maxSum, currentSum);
  }

  return maxSum;
}
```
