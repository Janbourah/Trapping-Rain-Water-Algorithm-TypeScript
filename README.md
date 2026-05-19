# Trapping-Rain-Water-Algorithm-TypeScript

This is the classic Trapping Rain Water problem. The core principle of this problem is that the amount of water trapped above any specific bar is determined by the minimum of the highest bars to its left and right, minus its own height.

# Here is a detailed breakdown

1. Pointer Initialization
   We start with two pointers at the very edges of the elevation map: left at index 0, and right at the last index. We also keep track of the tallest bars we've seen so far from both sides (leftMax and rightMax).

2. The Logic Loop
   We use a while (left < right) loop. At each step, we look at the heights at our left and right pointers.

- Why do we compare height[left] and height[right]? Water is bounded by the shorter of the two highest walls surrounding it. By comparing the current pointers, we guarantee that the side we process is currently the limiting factor for water height.

3. Processing the Left Side (height[left] < height[right])
   If the left bar is shorter, we know that any water trapped at the left index depends entirely on leftMax (because the right side is already taller and won't spill).

- If height[left] is taller than or equal to leftMax, it cannot trap water. It becomes the new leftMax.
- If height[left] is shorter than leftMax, it acts as a basin. We add (leftMax - height[left]) to our total water.
- Finally, we move the left pointer one step to the right.

4. Processing the Right Side (height[left] >= height[right])
   The logic mirrors the left side. Because the right bar is shorter or equal, the right side is the limiting boundary.

- If height[right] is taller than or equal to rightMax, it becomes the new rightMax.
- If height[right] is shorter than rightMax, we calculate the trapped water: (rightMax - height[right]).
- We move the right pointer one step to the left.
