public class IDE{
    public boolean isvalid(string s){
        stack<character> stack = new Stack<>();
        for (char c : s.tocharArray()) { 
            //O(n)
            if ( c == '(' || c == '{' || c == '['){
                stack.push(c);
            }else{
                if (stack.isEmpty()) return false;
                char lastOpen = stack.pop();

                if (c == ')' && lastOpen != '(') return false;
                if (c == ']' && lastOpen != '[') return false;
                if (c == '}' && lastOpen != '{') return false;
            }
            
        }  
        return stack.isEmpty();
    }
}
