class Solution {
    public int[] recoverOrder(int[] order, int[] friends) {
        HashSet<Integer> set = new HashSet<>();
        for (int i : friends)
            set.add(i);
        ArrayList<Integer> res = new ArrayList<>();

        for (int i : order) {
            if (set.contains(i))
                res.add(i);
        }
        return res.stream().mapToInt(Integer::intValue).toArray();
    }
}