class Solution {
public:
    ListNode* reverseList(ListNode* head) {
        ListNode*Pre=NULL;
        while(head!=NULL){
            ListNode*next=head->next;
            head->next=Pre;
            Pre=head;
            head=next;
        }
        return Pre;
    }
};