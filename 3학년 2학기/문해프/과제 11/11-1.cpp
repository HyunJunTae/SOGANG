#include <bits/stdc++.h>
using namespace std;

const int MAX = 1000000000;

int dfs (int current, int visited, int N, const vector<vector<int>> &cost_graph, vector<vector<int>> &dp) {

    // visited가 11..11 인 경우 -> 모든 나라를 다 방문함. 0번 노드로 돌아오는걸 추가.
    if (visited == (1<<N) - 1) {
        return (cost_graph[current][0] > 0) ? cost_graph[current][0] : MAX;
    }


    // dp[current][visited] 에 이미 값이 있으면, 이미 방문한거. 그 값 그대로 return
    int &ret = dp[current][visited]; // &를 붙여야 dp에 아래에서 ret=min() 으로 수정한 값이 실제 dp 에 반영됨
    if (ret != -1) return ret;


    // 없으면, 새로 구해야함.
    ret = MAX;
    for (int next = 0; next<N; ++next) {

        // 아직 방문 안한 곳이고, 길이 있는 곳이라면
        if (!( visited & (1<<next) ) && (cost_graph[current][next] > 0)) {
            int next_cost = dfs(next, visited | (1<<next), N, cost_graph, dp);
            if (next_cost < MAX) {
                ret = min(ret, cost_graph[current][next] + next_cost);
            }
        }
    }

    return ret;


}




int travelling(int N, const vector<vector<int>> &cost_graph) {
    int answer;

    // n*2^n 크기의 배열 생성
    vector<vector<int>> dp (N, vector<int> (1<<N, -1));

    // dfs를 이용해 dp 배열 채우기. 0번 노드에서 시작, visited 는 000..0001로 시작.
    answer = dfs(0, 1, N, cost_graph, dp);

    return answer;
}


int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    int N;
    cin >> N;

    vector<vector<int>> cost_graph(N, vector<int>(N));
    for (int i = 0; i < N; i++) {
        for (int j = 0; j < N; j++) {
            cin >> cost_graph[i][j];
        }
    }

    int ans = travelling(N, cost_graph);
    cout << ans << '\n';

    return 0;
}