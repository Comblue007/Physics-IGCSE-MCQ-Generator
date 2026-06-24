// Made by Bekzodbek Asiljanov
#include <bits/stdc++.h>
#include <cstdint>
#include <type_traits>
#include <vector>
using namespace std;
#define ll int64_t

int main()
{
    // freopen("speeding.in", "r", stdin);
    // freopen("speeding.out", "w", stdout);
    ios::sync_with_stdio(false);
    cin.tie(0);
    cout.tie(0);

    ll n;
    cin >> n;
    vector<ll> vec(n);
    for(ll i = 0; i < n; i++){
        cin >> vec[i];
    }
    ll cnt = 0;
    for(ll i = 0; i < n; i++){
        if(i >= n) break;
        if(vec[i + 1] > vec[i + 2]){
            cnt += abs(vec[i + 2 - vec[i]]);
            i++;
        }else{
            cnt += abs(vec[i + 1] - vec[i]);
        }
    }
    cout << cnt;
}