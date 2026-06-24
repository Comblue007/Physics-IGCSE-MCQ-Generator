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

    ll n, q;
    cin >> n >> q;
    ll lg = log2(n);
    vector<vector<ll>> sp(n, vector<ll>(lg + 1));
    
    for(ll i = 0; i < n; i++) cin >> sp[i][0];
    for(ll k = 1; k <= lg; k++){
        for(ll i = 0; i + (1<<k) <= n; i++){
            sp[i][k] = min(sp[i][k - 1], sp[i + (1<<(k - 1))][k - 1]);
        }
    }
    while(q--){
        ll l, r;
        cin >> l >> r;
        l--; r--;
        ll lg2 = log2(r - l + 1);
        ll ans = min(sp[l][lg2], sp[r - (1<<lg2) + 1][lg2]);
        cout << ans << "\n";
    }
}