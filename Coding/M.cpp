// Made by Bekzodbek Asiljanov
#include <bits/stdc++.h>
#include <cstdint>
#include <type_traits>
#include <vector>
using namespace std;
#define ll int64_t
int main(){
    // freopen("speeding.in", "r", stdin);
    // freopen("speeding.out", "w", stdout);
    ios::sync_with_stdio(false);
    cin.tie(0);
    cout.tie(0);
    ll t;
    cin >> t;
    while(t--){
        ll n;
        cin >> n;
        char ch[n][n];
        ll x1 = 0;
        ll y1 = 0;
        ll x2 = 0;
        ll y2 = n - 1;
        for(ll i = 0; i < n; i++){
            for(ll w = 0; w < n; w++){
                ch[i][w] = '.';
            }
            ch[i][0] = '#';
            ch[i][n - 1] = '#';
            ch[x1][y1] = '#';
            ch[x2][y2] = '#';
            if(x1 <= n / 2 && y1 <= n / 2 && x2 <= n / 2 && y2 >= n / 2){
                x1++;
                y1++;
                x2++;
                y2--;
            }
        }
        ch[n/2][n/2] = '#';
        for(ll i = 0; i < n; i++){
            for(ll w = 0; w < n; w++){
                cout << ch[i][w];
            }
            cout << "\n";
        }
    }    
}