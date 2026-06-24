// Made by Bekzodbek Asiljanov
#include <bits/stdc++.h>
#include <cstdint>
#include <type_traits>
#include <vector>
using namespace std;
#define ll int64_t
ll n;
vector<ll> vec;
ll solution(ll index, ll sum1, ll sum2){
    if(index == n){return abs(sum1 - sum2);}
    else{
        return min(solution(index + 1, sum1 + vec[index], sum2), solution(index + 1, sum1, sum2 + vec[index]));
    }
}
int main()
{
    // freopen("speeding.in", "r", stdin);
    // freopen("speeding.out", "w", stdout);
    ios::sync_with_stdio(false);
    cin.tie(0);
    cout.tie(0);
    cin >> n;
    vec.resize(n);
    for(ll i = 0; i < n; i++){
        cin >> vec[i];
    }
    cout << solution(0, 0, 0);
}