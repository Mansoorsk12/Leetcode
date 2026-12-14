import java.util.*;

class Solution {
    public long countConsistent(int[] nums) {
        int n = nums.length;
        long totalCount = 0;

        List<int[]> andList = new ArrayList<>();
        int[] stk=new int[n];
        int sz=0;

        for(int r=0;r<n;r++){
            int x=nums[r];
            while(sz>0 && nums[stk[sz-1]]>=x) sz--;
            stk[sz++]=r;
        
            List<int[]> nextAnd = new ArrayList<>();
            nextAnd.add(new int[] { x, 1 });
            for (int[] entry : andList) {
                int newAnd = entry[0] & x;
                if (nextAnd.get(nextAnd.size() - 1)[0] == newAnd) {
                    nextAnd.get(nextAnd.size() - 1)[1] += entry[1];
                } else {
                    nextAnd.add(new int[] { newAnd, entry[1] });
                }
            }
            andList = nextAnd;

            int hi=r;
            for(int[] g:andList){
                int v=g[0];
                int lo=hi-g[1]+1;

                int a=0,b=sz-1,p=-1;
                while(a<=b){
                    int m=(a+b)>>>1;
                    if(nums[stk[m]]<=v){p=stk[m]; a=m+1;}
                    else b=m-1;
                }
                int top=Math.min(hi,p);
                if(top>=lo) totalCount+=top -lo+1;
                hi=lo-1;
            }
        }
        return totalCount;
    }
}