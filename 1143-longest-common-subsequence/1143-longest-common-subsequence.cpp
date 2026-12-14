class Solution {
public:
    int solve(int n,int m,int i , int j, string &t1, string &t2, vector<vector<int>> &dp){
        if(i>=n or j>=m)
            return 0;
        if(dp[i][j]!=-1)
            return dp[i][j];
        if (t1[i]==t2[j])
            return dp[i][j]=1+solve(n,m,i+1,j+1,t1,t2,dp);
        else
            return dp[i][j]=max(solve(n,m,i+1,j,t1,t2,dp),solve(n,m,i,j+1,t1,t2,dp));
    }
    int longestCommonSubsequence(string t1, string t2) {
        int n=t1.size();
        int m=t2.size();
        vector<vector<int>> dp(n+1,vector<int>(m+1,-1));
        return solve(n,m,0,0,t1,t2,dp);
    }
};