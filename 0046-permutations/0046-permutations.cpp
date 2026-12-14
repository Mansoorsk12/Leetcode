class Solution {
public:
    void backtracker(vector<int>&nums,vector<int>&curr,vector<vector<int>> &res){
        if(curr.size()==nums.size())
        {
            res.push_back(curr);
            return;
        }
        for(auto num:nums){
            if(find(curr.begin(),curr.end(),num)==curr.end())
            {
                curr.push_back(num);
                backtracker(nums,curr,res);
                curr.pop_back();
            }
        }
        return ;
    }
    vector<vector<int>> permute(vector<int>& nums) {
        vector<vector<int>> res;
        vector<int>curr;
        backtracker(nums,curr,res);
        return res;
    }
};