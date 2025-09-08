const { styleText } = require( 'node:util' );

const nums: number[] = [ -2, 1, -3, 4, -1, 2, 1, -5, 4 ];
// Output: 6

console.log( `与えられた配列 nums = [${ nums }]` );

let sum: number = nums[ 0 ]!;
console.log( `はじめの合計値sum = ${ sum }` );
const answer: number[] = [];

console.log( '---' );

for ( let i: number = 1; i < nums.length; i++ ) {

  let num: number = nums[ i ]!;
  console.log( `現在の合計値sum = ${ sum }` );
  console.log( `次の要素配列要素 num[${ i }] = `, num );
  console.log( `現在の合計値 + 次の要素値の和: ${ sum } + ${ nums[ i ] } = ${ sum + num }` );

  if ( num > ( sum + num ) ) {
    console.log( `${ styleText( 'magenta', `現在の合計値 + 次の要素値の和 ${ sum + num }` ) }よりも、 ${ styleText( 'cyan', `次の要素値 ${ num } 単体` ) }の方が大きい( ${ styleText( 'magenta', `${ sum + num }` ) } <  ${ styleText( 'cyan', `${ num }` ) } )ので、配列要素の合計をリセットしてsumには新たにnum = ${ num }を代入します。` );
    // sum = num;
  } else {
    console.log( `${ styleText( 'cyan', `次の要素値 ${ num } 単体` ) }よりも、${ styleText( 'magenta', `現在の合計値 + 次の要素値の和 ${ sum + num }` ) }  の方が大きい( ${ styleText( 'magenta', `${ sum + num }` ) } > ${ styleText( 'cyan', `${ num }` ) }  )ので、配列要素の合計を継続します。` );
    // sum = sum + num;
  }

  // 合計値よりも、次の要素値の方が大きい場合は、合計値をリセットする
  sum = Math.max( sum + num, num );

  answer.push( sum );
  console.log( '---' );

  // let max: number = ans[ 0 ]!;
  // for ( let j: number = 1; j < ans.length; j++ ) {
  //   if ( max < ans[ j ]! ) {
  //     max = ans[ j ]!;
  //   }
  // }
  // console.log( `合計値が最大となった値: ${ max }` );
}

console.log( `合計値の推移 ans = [${ answer }]` );

const max: number = Math.max(...answer);

// let max: number = ans[ 0 ]!;
// for ( let j: number = 1; j < ans.length; j++ ) {
//   if(max < ans[j]!) {
//     max = ans[j]!;
//   }
// }
console.log( `合計値が最大となった値: ${ max }` );
