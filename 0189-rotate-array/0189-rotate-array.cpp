class Solution {
public:
    void swap(int*s,int *e)
    {
        int temp;
        temp=*s;
        *s=*e;
        *e=temp;
    }
    void reverse(vector<int>&a, int start, int end)
    {
        while(start<end)
            swap(&a[start++],&a[end--]);
    }
    void rotate(vector<int>& a, int k) {
        int n=a.size();
        k=k%n;
        if(n<2) return;
        if(k==0) return;
        reverse(a,0,n-k-1);
        reverse(a,n-k,n-1);
        reverse(a,0,n-1);
    }
};