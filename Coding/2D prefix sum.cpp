// Made by Bekzodbek Asiljanov
#include <bits/stdc++.h>
#include <cstdint>
#include <type_traits>
#include <vector>
#include <cctype>
using namespace std;
#define ll int64_t
int main()
{
    // freopen("speeding.in", "r", stdin);
    // freopen("speeding.out", "w", stdout);
    ios::sync_with_stdio(false);
    cin.tie(0);
    cout.tie(0);
    
    ll n, m, q;
    cin >> n >> m >> q;
    vector<vector<ll>> vec(n + 1, vector<ll>(m + 1, 0)); 
    
    for(ll i = 1; i <= n; i++){
        for(ll j = 1; j <= m; j++){
            cin >> vec[i][j];
            vec[i][j] += vec[i - 1][j] + vec[i][j - 1] - vec[i - 1][j - 1];
        }
    }
    
    while(q--){
        ll i1, j1, i2, j2;
        cin >> i1 >> j1 >> i2 >> j2;
        ll summ = vec[i2][j2] - vec[i1 - 1][j2] - vec[i2][j1 - 1] + vec[i1 - 1][j1 - 1];
        cout << summ << "\n"; 
    }
}