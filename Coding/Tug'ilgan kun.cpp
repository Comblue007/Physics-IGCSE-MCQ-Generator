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

    ll x;
    cin >> x;
    
    ll kun = x * 365;
    ll yr = kun / 364;
    kun -= (yr * 364);
    if(yr % 365 == 0){
        cout << yr - 1 << " " << 364;
    }else cout << yr << " " << kun;
}