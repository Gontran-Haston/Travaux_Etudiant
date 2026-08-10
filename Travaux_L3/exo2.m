% -------------------------------------------------------------------------
% Exercice 2 - f(x) = x^3 - 2x - 5
% -------------------------------------------------------------------------

clear; clc;

f = @(x) x.^3 - 2*x - 5;

% 1. Recherche d intervalle
disp('f(2) = '); disp(f(2));
disp('f(3) = '); disp(f(3));
disp('→ Racine dans [2, 3]');

% 4. Résolution numérique [2,3] avec tol = 1e-8
a = 2; b = 3; tol = 1e-8;

fprintf('\nMéthode bissection [2,3] tol=1e-8\n');
[racine_b, iter_b, xs_b] = bissection_trace(f, a, b, tol);
fprintf('Racine ≈ %.12f   (%d itérations)\n', racine_b, iter_b);

fprintf('\nMéthode fausse position [2,3] tol=1e-8\n');
[racine_fp, iter_fp, xs_fp] = fausse_position_trace(f, a, b, tol);
fprintf('Racine ≈ %.12f   (%d itérations)\n', racine_fp, iter_fp);

% 5. Accélération d'Aitken (sur la séquence des approximations)
disp('Aitken sur bissection :');
aitken_b = aitken(xs_b);
disp('Dernières valeurs Aitken :'); disp(aitken_b(end-4:end)');

disp('Aitken sur fausse position :');
aitken_fp = aitken(xs_fp);
disp('Dernières valeurs Aitken :'); disp(aitken_fp(end-4:end)');

% -------------------------------------------------------------------------
% Variantes avec traçage des approximations
% -------------------------------------------------------------------------
function [racine, iter, xs] = bissection_trace(f, a, b, tol, maxiter)
    if nargin < 5, maxiter = 200; end
    xs = [];
    iter = 0;
    while (b - a) > tol && iter < maxiter
        c = (a + b)/2;
        xs = [xs; c];
        if f(a)*f(c) < 0
            b = c;
        else
            a = c;
        end
        iter = iter + 1;
    end
    racine = (a + b)/2;
end

function [racine, iter, xs] = fausse_position_trace(f, a, b, tol, maxiter)
    if nargin < 5, maxiter = 200; end
    xs = [];
    fa = f(a); fb = f(b);
    iter = 0;
    while (b - a) > tol && iter < maxiter
        c = a - fa*(b-a)/(fb-fa);
        xs = [xs; c];
        fc = f(c);
        if fa*fc < 0
            b = c; fb = fc;
        else
            a = c; fa = fc;
        end
        iter = iter + 1;
    end
    racine = c;
end

% -------------------------------------------------------------------------
% Accélération d Aitken
% -------------------------------------------------------------------------
function y = aitken(x)
    n = length(x);
    y = zeros(n-2,1);
    for i = 1:n-2
        x0 = x(i); x1 = x(i+1); x2 = x(i+2);
        den = x2 - 2*x1 + x0;
        if abs(den) > 1e-14
            y(i) = x0 - (x1 - x0)^2 / den;
        else
            y(i) = x2;  % cas dégénéré
        end
    end
end
