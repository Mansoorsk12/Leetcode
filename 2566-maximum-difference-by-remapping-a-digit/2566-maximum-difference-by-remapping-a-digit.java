class Solution {
    public int minMaxDifference(int num) {
        String n=String.valueOf(num);

        char toReplaceMax=0;
        for(int i=0;i<n.length();i++){
            if(n.charAt(i)!='9'){
                toReplaceMax=n.charAt(i);
                break;
            }
        }
        String maxStr=n;
        if(toReplaceMax!=0){
            maxStr=maxStr.replace(toReplaceMax,'9');
        }
        char toReplaceMin=0;
        for(int i=0;i<n.length();i++){
            if(n.charAt(i)!='0'){
                toReplaceMin=n.charAt(i);
                break;
            }
        }
        String minStr=n;
        if(toReplaceMin!=0){
            minStr=minStr.replace(toReplaceMin,'0');
        }
        return Integer.parseInt(maxStr)-Integer.parseInt(minStr);
    }
}