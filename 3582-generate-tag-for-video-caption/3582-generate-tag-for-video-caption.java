class Solution {
    public String generateTag(String caption) {
        String [] words=caption.trim().split(" ");

        if(words.length==0){
            return "#";
        }
        StringBuilder sb =new StringBuilder("#");
        sb.append(words[0].toLowerCase());

        for(int i=1; i<words.length;i++){
            sb.append(words[i].isEmpty()?words[i]:Character.toUpperCase(words[i].charAt(0))+words[i].substring(1).toLowerCase());
        }
        return sb.substring(0,Math.min(sb.length(),100));
    }
}