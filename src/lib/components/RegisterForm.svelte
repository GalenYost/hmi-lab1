<script lang="ts">
    import Popup from "$lib/components/Popup.svelte";
    import Backdrop from "$lib/components/Backdrop.svelte";
    import { scale } from "svelte/transition";
    import { invalidateAll } from "$app/navigation";
    import { enhance } from "$app/forms";

    let {
        show = $bindable(false),
        openLoginForm,
    }: {
        show: boolean;
        openLoginForm: () => void,
    } = $props();

    let username = $state("");
    let password = $state("");
    let isSubmitting = $state(false);
    let isSuccess = $state(false);
    let message = $state<string | undefined>();

    const submitAction = async () => {
        isSubmitting = true;

        return async ({ result, update }) => {
            if (result.type === "success" || result.type === "redirect") {
                isSuccess = true;
                setTimeout(async () => {
                    isSubmitting = false;
                    show = false;
                    isSuccess = false;
                    await invalidateAll();
                }, 1000);
                update();
            } else {
                isSuccess = false;
                if (result.data && result.data.message) message = result.data.message;
                setTimeout(async () => {
                    message = undefined;
                    isSubmitting = false;
                    await invalidateAll();
                }, 1000);
                update();
            }
        }
    }
</script>

{#if show}
    <Backdrop
        onclose={() => show = false}
        containerClass="flex items-center justify-center"
    >
        <Popup
            componentClass="dialog flex flex-col items-center justify-center gap-6"
            animationDuration={100}
            inTransition={scale}
            outTransition={scale}
            inParams={{ start: 0.7, duration: 100 }}
            outParams={{ start: 0.7, duration: 100 }}
            onclose={() => show = false}
            ignoreItemsClick={[]}
        >
            <div class="header">
                <h2 class="title">Форма реєстрації</h2>
            </div>

            <div class="separator bg-[var(--color-action-border)]"></div>

            <form
                method="POST"
                action="/?/register"
                class="form-container"
                use:enhance={submitAction}
            >
                <div class="input-group">
                    <label for="register-username-input">Користувач</label>
                    <input
                        type="text"
                        name="username"
                        id="register-username-input"
                        bind:value={username}
                        class="input-field"
                        required
                        disabled={isSubmitting}
                    />
                </div>
                <div class="input-group">
                    <label for="register-password-input">Пароль</label>
                    <input
                        type="password"
                        name="password"
                        id="register-password-input"
                        bind:value={password}
                        class="input-field"
                        required
                        disabled={isSubmitting}
                    />
                </div>
                <button type="submit" class="submit-btn" disabled={isSubmitting}>
                    {isSubmitting ? (isSuccess ? "Успіх!" : (message ? message : "Перевірка...")) : "Реєстрація"}
                </button>
                <button
                    type="button"
                    class="hover:underline"
                    onclick={openLoginForm}
                >Уже є аккаунт? Увійти</button>
            </form>
        </Popup>
    </Backdrop>
{/if}

<style lang="postcss">
    @reference "tailwindcss";

    .header {
        @apply flex w-full flex-col gap-1 text-center;
    }

    .title {
        @apply text-2xl font-bold text-[var(--color-accent-base)];
    }

    .form-container {
        @apply w-full min-w-[280px] flex flex-col gap-5;
    }

    .input-group {
        @apply flex flex-col gap-1.5;
        label {
            @apply text-sm font-medium text-[var(--color-text-inverse)];
        }
    }

    .submit-btn {
        @apply mt-2 w-full rounded-md bg-[var(--color-accent-base)] px-4 py-2.5;
        @apply text-center font-semibold text-[var(--color-bg-panel-dark)];
        @apply transition-all duration-200;
        @apply hover:bg-[var(--color-accent-light)];
        @apply focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-light)] focus:ring-offset-2 focus:ring-offset-[var(--color-bg-panel)];
        @apply disabled:cursor-not-allowed disabled:opacity-70;
    }
</style>
