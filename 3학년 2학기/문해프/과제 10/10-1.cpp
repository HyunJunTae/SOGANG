#include <bits/stdc++.h>

using namespace std;

vector<int> pebbles(int N, int K, string S) {
    vector<int> ans;

    // 1. W 인덱스 골라서 벡터 담아두기
    vector<int> w_indices;
    for (int i=0; i<S.length(); ++i) {
        if (S[i] == 'W') {
            w_indices.push_back(i);
        }
    }

    // 만약 백돌 개수 자체가 K 보다 작거나 같다면, 그냥 다 뒤집으면 됨
    if (w_indices.size() <= K) {
        return w_indices;
    }

    // 2. 양 끝점과 흰 돌 위치를 통해, 사이 거리 계산해서 벡터 담아두기
    vector<int> distances;
    int count = 0;
    for (int i=0; i<S.size(); ++i) {
        if (S[i] == 'B') {
            ++count;
        }

        else if (S[i] == 'W') {
            distances.push_back(count);
            count = 0;
        }
    }
    distances.push_back(count);

    // 3. k+1 크기의 슬라이딩 윈도우로 최대값 찾기
    int max = -1;
    int max_index;
    for(int i=0; i<distances.size() - K; ++i) {

        int current = 0;

        for (int j=0; j<K+1; ++j) {
            current += distances[i+j];
        }

        if (current > max) {
            max = current;
            max_index = i;
        }

    }

    // 4. w_indices와 max_index를 이용해 뒤집어야하는 백돌을 ans에 담기
    for (int i=0; i<K; ++i) {
        ans.push_back(w_indices[max_index + i]);
    }

    return ans;
}

int main() {
    int N, K;
    string S;

    cin >> N >> K >> S;

    vector<int> ans = pebbles(N, K, S);

    cout << ans.size() << '\n';
    for (int x: ans) cout << x + 1 << ' ';
    cout << '\n';

    return 0;
}