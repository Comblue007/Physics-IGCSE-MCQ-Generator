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
    ll x, y, m;
    cin >> x >> y >> m;
    ll ans = 0;
    ll cnx = m / x;
    while(true){
        ll tes = (m - (cnx * x)) / y;
        ans = max(ans, cnx * x + tes * y);
        cnx--;
        if(cnx == 0) break;
    }
    cout << ans;
}