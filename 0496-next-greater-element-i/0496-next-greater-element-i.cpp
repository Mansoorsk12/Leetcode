class Solution {
public:
    vector<int> nextGreaterElement(vector<int>& nums1, vector<int>& nums2) {
        stack <int> s;
        unordered_map<int,int>m;
        int n2=nums2.size();
        for(int index=0; index<n2; index++){
            while(!s.empty()&& s.top()<=nums2[index]){
                m[s.top()]=nums2[index];
                s.pop();
            }
            s.push(nums2[index]);
        }int n1=nums1.size();
        for(int index=0; index<n1; index++){
            nums1[index]=m.count(nums1[index])?m[nums1[index]]:-1;
        }
        return nums1;
    }
};