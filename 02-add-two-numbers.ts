class ListNode {
    val: number;
    next: ListNode | null;

    constructor(val = 0, next: ListNode | null = null) {
        this.val = val;
        this.next = next;
    }
}

function addTwoNumbers(l1: ListNode | null, l2: ListNode | null): ListNode | null {
    const dummy = new ListNode(0);
    let current = dummy;
    let carry = 0;

    while (l1 !== null || l2 !== null || carry !== 0) {
        const sum = (l1?.val ?? 0) + (l2?.val ?? 0) + carry;
        carry = Math.floor(sum / 10);
        current.next = new ListNode(sum % 10);
        current = current.next;

        l1 = l1?.next ?? null;
        l2 = l2?.next ?? null;
    }

    return dummy.next;
}


function toList(nums: number[]): ListNode | null {
    const dummy = new ListNode(0);
    let curr = dummy;
    for (const n of nums) {
        curr.next = new ListNode(n);
        curr = curr.next;
    }
    return dummy.next;
}


function toArray(node: ListNode | null): number[] {
    const result: number[] = [];
    while (node !== null) {
        result.push(node.val);
        node = node.next;
    }
    return result;
}


console.log(toArray(addTwoNumbers(toList([2,4,3]), toList([5,6,4]))));
console.log(toArray(addTwoNumbers(toList([0]), toList([0]))));
console.log(toArray(addTwoNumbers(toList([9,9,9,9,9,9,9]), toList([9,9,9,9]))));
