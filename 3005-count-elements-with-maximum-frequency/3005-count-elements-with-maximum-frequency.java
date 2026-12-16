class Solution {
    public int maxFrequencyElements(int[] nums) {
        HashMap<Integer,Integer> map=new HashMap<>();
        int count=0;
        int freq=0;
        for(int i: nums){
            map.put(i,map.getOrDefault(i,0)+1);
        }
        for(int value:map.values()){
            if(value==freq){
                count++;
            }else if(value >freq){
                freq=value;
                count=1;
            }
        }
        return freq*count;
    }
}