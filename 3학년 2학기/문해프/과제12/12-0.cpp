#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

vector<int> parent;

bool compare(const vector<int>& a, const vector<int>& b) {
    return a[2] < b[2];
}

// 특정 노드의 최종 부모가 누구인가, 즉 어느 그룹에 속해있나를 판정.
int find_parent(const int& x) {
    if (parent[x] == x) return x;
    else {
        parent[x] = (find_parent(parent[x]));
        return parent[x];
    }
}

// 두 그룹을 합칠 수 있나 판정. 합칠 수 있으면 합치기
bool unite (const int& a, const int& b) {
    int a_parent = find_parent(a);
    int b_parent = find_parent(b);

    if (a_parent == b_parent) return false;

    else {
        parent[b_parent] = a_parent;
        return true;
    }
}

long long roadNetwork(int N, vector<vector<int> > &roads) {
    long long answer = 0;



    // 1. 연결된 도시 개수 카운팅. 엣지가 N-1 개가 되면 다 연결된거임.
    int count = 0;

    // 2. roads에 경로들을 비용 순서로 정렬.
    sort(roads.begin(), roads.end(), compare);

    // 아래를 반복
    // 1. 하나 꺼내기.
    // 2. 그거 추가했을 때 cycle이 안생긴다면, 추가.
    // 3. 모두 다 연결되었다면 종료.
    bool unite_possible;
    for (const vector<int>& road : roads) {
        unite_possible = unite(road[0], road[1]);

        if (unite_possible) {
            answer += road[2];
            ++count;
        }

        if (count == N-1) break;
    }


    if (count != N-1) {
        answer = -1;
    }

    return answer;
}


int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(0);

    int N, M;
    cin >> N >> M;

    // N 에 맞춰서 parent 배열을 초기화. 초기값은 자기 자신
    parent.resize(N+1);
    for (int i=1; i<=N; ++i) {
        parent[i] = i;
    }

    vector<vector<int> > roads(M, vector<int>(3));
    for (int i = 0; i < M; i++) {
        cin >> roads[i][0] >> roads[i][1] >> roads[i][2];
    }

    long long ans = roadNetwork(N, roads);
    cout << ans << '\n';

    return 0;
}
