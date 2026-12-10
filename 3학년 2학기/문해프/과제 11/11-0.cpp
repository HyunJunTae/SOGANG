#include <bits/stdc++.h>
using namespace std;

bool cmp (const pair<int, int>& a, const pair<int, int>& b) {

    if (a.second == b.second) a.first < b.first;
    return a.second < b.second;
}

vector<pair<int, int>> salesman(int N, vector<pair<int, int>> meetings) {
    vector<pair<int, int>> answer;

    // meetings 를 second 기준으로 오름차순 정렬. second가 같으면 first 기준 오름차순 정렬
    sort(meetings.begin(), meetings.end(), cmp);


    // string current_time = "000000";
    int current_time = 0;
    for (int i=0; i<meetings.size(); ++i) {
        // 현재 시작할 수 있는걸 선택
        // if (stoi(current_time) <= meetings[i].first) {
        if (current_time <= meetings[i].first) {
            answer.push_back(meetings[i]);

            // current_time = to_string(meetings[i].second);
            current_time = meetings[i].second;
        }
    }

    return answer;
}


int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    int N;
    cin >> N;
    vector<pair<int, int>> meetings(N);

    for (int i = 0; i < N; i++) {
        cin >> meetings[i].first >> meetings[i].second;
    }

    vector<pair<int, int>> ans = salesman(N, meetings);

    for (auto meeting: ans) {
        cout << meeting.first << " " << meeting.second << " ";
    }
    cout << '\n';

    return 0;
}