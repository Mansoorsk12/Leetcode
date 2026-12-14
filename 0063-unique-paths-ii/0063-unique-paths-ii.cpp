class Solution {
public:
    int m,n;
    int unique(int i, int j,vector<vector<int>> & ob, vector <vector<int>> &dp) {
    if(i>=m || j>=n) return 0;
    if(ob[i][j]==1)return 0;
    if(dp[i][j]!=-1) return dp[i][j];
    if(i==m-1 && j==n-1) return 1;
    return dp[i][j]=unique(i,j+1,ob,dp) + unique(i+1,j,ob,dp);
    }
    int uniquePathsWithObstacles(vector<vector<int>>& Grid){
        m=Grid.size();
        n=Grid[0].size();
        vector<vector<int>>dp (m+1,vector <int>(n+1,-1));
        return unique(0,0,Grid,dp);
    }
};