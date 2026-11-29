public class StockOptimiser {
    public int maxProfit(int[] princes){
        if (prices==null || prices.length < 2) return 0;
        int minPrice = Integer.MAX_VALUE;
        int maxProfit=0;
        for(int price : prices){
            if (price < minPrice){
                minPrice=price;

            } else if {
                if (price - minPrice < maxProfit){
                    maxProfit = price - minPrice;
                }
            }
        }
        return maxProfit;

    }
}

