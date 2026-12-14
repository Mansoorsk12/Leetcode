class Solution {
    public int largestAltitude(int[] gain) {
        int highest=0;
        int[] arr=new int[gain.length+1];
    
        for(int i=1;i<=gain.length;i++){
            arr[i]=arr[i-1]+gain[i-1];
            highest=Math.max(highest,arr[i]);
        }
        return highest;
    }
}