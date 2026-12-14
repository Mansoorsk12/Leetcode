class Solution {
public:
    int largestRectangleArea(vector<int>& h) {
        int n=h.size();
        int lfs[n];
        int rfs[n];
        int maxArea=0;
        stack<int>s;
        for(int index=0; index<n;index++){
            while(!s.empty()&& h[s.top()]>=h[index]){
                s.pop();
            }
            if(s.empty())
                lfs[index]=0;
            else
                lfs[index]=s.top()+1;
            s.push(index);
        }
        while(!s.empty()) s.pop();
        for(int index=n-1; index>=0; index--){
            while(!s.empty() && h[s.top()]>=h[index]){
                s.pop();
            }
            if(s.empty())
                rfs[index]=n-1;
            else
                rfs[index]=s.top()-1;
            s.push(index);
        }
        for(int index=0; index<n; index++){
            maxArea=max(maxArea,h[index]*(rfs[index]-lfs[index]+1));
        }
        return maxArea;
    }
};