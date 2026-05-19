function trapRainWater(height: number[]): number {
  //   If the array is empty or has less than 3 bars, it can't trap water.
  if (!height || height.length < 3) {
    return 0;
  }

  let left = 0;
  let right = height.length - 1;

  let leftMax = 0;
  let rightMax = 0;

  let totalWater = 0;

  while (left < right) {
    const leftHeight = height[left]!;
    const rightHeight = height[right]!;

    if (leftHeight < rightHeight) {
      if (leftHeight >= leftMax) {
        leftMax = leftHeight;
      } else {
        totalWater += leftMax - leftHeight;
      }
      left++;
    } else {
      if (rightHeight >= rightMax) {
        rightMax = rightHeight;
      } else {
        totalWater += rightMax - rightHeight;
      }
      right--;
    }
  }

  return totalWater;
}

//Example
const elevationMap = [3, 0, 1, 0, 4, 0, 2];
const result = trapRainWater(elevationMap);
console.log(`Total water trapped: ${result}`);
//Expected Output: Total water trapped: 10
