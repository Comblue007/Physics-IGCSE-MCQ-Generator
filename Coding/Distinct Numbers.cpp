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
    ll ans = 1;
    for(ll i = 0; i < n; i++) cin >> vec[i];
    
    sort(vec.begin(), vec.end());
    for(ll i = 1; i < n; i++){
        if(vec[i] != vec[i - 1]) ans++;
    }
    cout << ans;
}