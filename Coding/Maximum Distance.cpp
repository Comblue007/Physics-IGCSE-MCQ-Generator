// Made by Bekzodbek Asiljanov
#include <bits/stdc++.h>
#include <cstdint>
#include <type_traits>
#include <vector>
using namespace std;
#define ll int64_t
int main()
{
    // freopen("pails.in", "r", stdin);
    // freopen("pails.out", "w", stdout);
    ios::sync_with_stdio(false);
    cin.tie(0);
    cout.tie(0);
    ll n;
    cin >> n;
    vector<ll> x(n);
    vector<ll> y(n);
    for(ll i = 0; i < n; i++){
        cin >> x[i];
    }
    for(ll i = 0; i < n; i++){
        cin >> y[i];
    }
    ll ans = 0;
    for(ll i = 0; i < n; i++){
        for(ll w = i + 1; w < n; w++){
            ll xd = x[i] - x[w];
            ll yd = y[i] - y[w];
            ll dis = xd * xd + yd * yd;
            ans = max(ans, dis);
        }
    }
    cout << ans;
}