#include <bits/stdc++.h>
using namespace std;


// 물 최대양을 반환
int maxWater(vector<int>& arr, int index1, int index2) {
    int res = 0;

    // 만약 주어진 범위가 딱 2칸보다 작다면, return 0
    if (abs(index2 - index1) <= 1) {
        // cout << index1 << " " << index2 << " " << "returned 1" << endl;
        return 0;
    }

    // 1. 주어진 범위 안에서 가장 높은 두 인덱스 찾기
    int max_height1 = 0;
    int max_index1 = -1;
    for (int i=index1; i<=index2; ++i) {
        if (arr[i] > max_height1) {
            max_height1 = arr[i];
            max_index1 = i;
        }
    }

    int max_height2 = 0;
    int max_index2 = -1;
    for (int i=index1; i<=index2; ++i) {
        if (i == max_index1) continue;

        if (arr[i] > max_height2) {
            max_height2 = arr[i];
            max_index2 = i;
        }
    }

    // 2. 만약 둘 중 하나라도 인덱스가 -1 -> 벽이 없음 -> 물을 못채움. 0 반환.
    if (max_index1 == -1 || max_index2 == -1) {
        return 0;
    }

    // 3. max_index 1 2 중에 1이 더 작은 인덱스가 되도록 변경
    if (max_index1 > max_index2) {
        int temp = max_index1;
        max_index1 = max_index2;
        max_index2 = temp;
    }

    int current_max_water;

    // 4. 만약 두 인덱스 차이가 1 이하 -> 물 못채움. current_max_water = 0.
    if (max_index2 - max_index1 <= 1) {
        current_max_water = 0;
    }

    // 4. 물 채우기 가능 -> 두 인덱스 사이에 담을 수 있는 물의 양 계산
    else {
        current_max_water = max_height2 * (max_index2 - max_index1 - 1); 

        for (int i=max_index1+1; i<max_index2; ++i) {
            current_max_water -= arr[i];
        }

        res += current_max_water;
    }


    // 5. 남은 두 부분에 대해 maxWater를 재실행
    res += maxWater(arr, index1, max_index1);
    res += maxWater(arr, max_index2, index2);

    

    return res;
}


int main() {
    ios_base::sync_with_stdio(0);
    cin.tie(0);

    int test_num;
    cin >> test_num; 

    for (int t = 0; t < test_num; ++t) {
        int B;
        cin >> B; 

        vector<int> arr(B);
        for (int i = 0; i < B; ++i) {
            cin >> arr[i];
        }

        cout << maxWater(arr, 0, B-1) << endl;
    }

    return 0;
}